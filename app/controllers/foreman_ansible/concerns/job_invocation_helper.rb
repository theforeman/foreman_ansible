# frozen_string_literal: true

module ForemanAnsible
  module Concerns
    # Helpers to compose the JobInvocation in other controllers
    module JobInvocationHelper
      extend ActiveSupport::Concern

      def job_composer(feature_name, target)
        composer = ::JobInvocationComposer.for_feature(feature_name, target)
        return composer if composer.save
        msg = if target.blank?
                N_('There are no Ansible roles to play')
              else
                format(N_('Could not run Ansible roles for %{host}'),
                       :host => target)
              end
        raise ::Foreman::Exception.new(msg)
      end

      private

      def hostgroup_search(hostgroups)
        groups = Array(hostgroups)
        message = N_('No matching host groups were selected')
        raise ::Foreman::Exception.new(message) if groups.any?(&:nil?)

        ids = groups.flat_map(&:subtree_ids).uniq
        raise ::Foreman::Exception.new(message) if ids.empty?

        "hostgroup_id ^ (#{ids.join(',')})"
      end
    end
  end
end
